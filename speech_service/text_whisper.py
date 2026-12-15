import os
from faster_whisper import WhisperModel
import time

cuda_dll_dir = os.add_dll_directory(
    r"D:\cuda-libs\libcublas-windows-x86_64-12.8.4.1-archive\bin"
)

model_size="small.en"
print('Loading Whisper Model')
model = WhisperModel(model_size, device="cuda", compute_type="int8")

def stt(file):
    # start_time = time.perf_counter()
    segments,info=model.transcribe(file,beam_size=5,vad_filter=True, condition_on_previous_text=False)
    print("Detected language-",info.language)
    res=""
    for segment in segments:
        res=segment.text
    return res


# end_time = time.perf_counter()

# print(f"Processing time: {end_time - start_time:.2f}s")