from typing import Optional
from pydantic import BaseModel

class CheckoutRequest(BaseModel):
    courseId: str
    paymentMethod: str  # 'card', 'netbanking', 'upi'
    amount: float

class CheckoutResponse(BaseModel):
    transactionId: str
    status: str
    message: str
    courseId: str
