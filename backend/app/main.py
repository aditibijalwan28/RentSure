from fastapi import FastAPI, File, Form, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.services.vision_ai import compare_room_photos, ComparisonResult

app = FastAPI(title="RentSure API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "RentSure"}

@app.post("/api/compare", response_model=ComparisonResult)
async def compare_photos(
    room_label: str = Form(..., example="Kitchen - Sink"),
    move_in: UploadFile = File(...),
    move_out: UploadFile = File(...),
):
    if not move_in.content_type.startswith("image/") or not move_out.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Both files must be images.")

    try:
        in_bytes = await move_in.read()
        out_bytes = await move_out.read()
        return compare_room_photos(room_label, in_bytes, out_bytes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Comparison failed: {str(e)}")