import os
from io import BytesIO
from typing import Literal, Optional

from dotenv import load_dotenv
from google import genai
from google.genai import types
from PIL import Image
from pydantic import BaseModel, Field

load_dotenv()


class EstimatedCostINR(BaseModel):
    min: int = Field(description="Minimum estimated repair cost in INR")
    max: int = Field(description="Maximum estimated repair cost in INR")


class ComparisonResult(BaseModel):
    room: str = Field(description="Room or area being compared")
    classification: Literal["no_change", "normal_wear", "possible_damage", "unclear_angle"]
    summary: str = Field(description="Plain-language explanation of what changed or stayed the same")
    flagged_issues: list[str] = Field(
        default_factory=list, description="Specific visible changes or damages"
    )
    estimated_cost_inr: Optional[EstimatedCostINR] = None
    confidence: Literal["low", "medium", "high"]


def _prepare_image(image_bytes: bytes, max_size: int = 1280) -> bytes:
    img = Image.open(BytesIO(image_bytes)).convert("RGB")
    img.thumbnail((max_size, max_size))
    out = BytesIO()
    img.save(out, format="JPEG", quality=85)
    return out.getvalue()


def compare_room_photos(
    room_label: str, move_in_bytes: bytes, move_out_bytes: bytes
) -> ComparisonResult:
    if os.getenv("MOCK_AI", "false").lower() == "true" or not os.getenv("GEMINI_API_KEY"):
        return ComparisonResult(
            room=room_label,
            classification="possible_damage",
            summary="Mock comparison: minor scuff detected near the lower edge; verify angle in final review.",
            flagged_issues=["Possible surface scuff (mock mode)"],
            estimated_cost_inr=EstimatedCostINR(min=500, max=1200),
            confidence="medium",
        )

    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    img_in = _prepare_image(move_in_bytes)
    img_out = _prepare_image(move_out_bytes)
    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    prompt = f"""
You are a fair, neutral rental property inspection assistant in India.
Compare the FIRST image (move-in photo) and SECOND image (move-out photo) for: {room_label}.

- Ignore lighting changes, shadows, minor dust, or small personal items moved.
- Separate normal aging/wear-and-tear (e.g. slight paint fade) from actual damage (e.g. cracked tile, deep wall stain, broken switch/tap, major scuff).
- If the two photos are taken from completely different angles or show different areas, return classification='unclear_angle' and confidence='low'.
- Only include estimated_cost_inr (realistic Indian local repair/labour rate) when classification is 'possible_damage'.
- Keep summary neutral and concise.
"""

    response = client.models.generate_content(
        model=model_name,
        contents=[
            types.Part.from_bytes(data=img_in, mime_type="image/jpeg"),
            types.Part.from_bytes(data=img_out, mime_type="image/jpeg"),
            prompt,
        ],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ComparisonResult,
            temperature=0.2,
        ),
    )

    return ComparisonResult.model_validate_json(response.text)