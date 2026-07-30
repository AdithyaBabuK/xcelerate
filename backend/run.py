import os
import uvicorn

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    print("\n" + "=" * 60)
    print(" [Xcelerate LMS] Launching FastAPI Backend Server...")
    print(f" Server URL: http://{host}:{port}")
    print(f" Interactive API Docs: http://{host}:{port}/docs")
    print("=" * 60 + "\n")
    
    uvicorn.run("app.main:app", host=host, port=port, reload=False if os.getenv("PORT") else True)

