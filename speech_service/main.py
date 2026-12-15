from fastapi import FastAPI, UploadFile
import os, tempfile
from text_whisper import stt
app=FastAPI()
@app.get('/health')
def health():
    return{"message":"Service live and running"}

@app.post('/transcribe')
async def transcribe(file:UploadFile):
    suffix=os.path.splitext(file.filename)[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(await file.read())
        tmp_path=tmp.name
    try:
        res=stt(tmp_path)
        return {"Audio content":res}
    finally:
        os.unlink(tmp_path)