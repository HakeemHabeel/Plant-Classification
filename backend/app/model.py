import torch, io, json
from PIL import Image
from torchvision import transforms
from torch.nn import functional as F

transform = transforms.Compose([
    transforms.Resize(320),
    transforms.CenterCrop(299),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406],[0.229,0.224,0.225])
])


with open("metrics.json", "r") as f:
    METRICS = json.load(f)
CLASSES = [d["class"] for d in METRICS["per_class"]]

def load_model():
    model = torch.hub.load('pytorch/vision', 'inception_v3', weights=None)
    model.aux_logits = False
    model.fc = torch.nn.Linear(model.fc.in_features, len(CLASSES))
    
    # Load checkpoint (your model.pt)
    state = torch.load("model.pt", map_location="cpu")
    model.load_state_dict(state, strict=False)  # tolerate aux + fc mismatch
    model.eval()
    return model


def predict_image(model, img_bytes):
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    x = transform(img).unsqueeze(0)
    with torch.no_grad():
        out = model(x)
        probs = F.softmax(out, dim=1)[0]
        topk = torch.topk(probs, k=3)
    result = [
        {"class": CLASSES[i], "prob": float(p)}
        for p, i in zip(topk.values, topk.indices)
    ]
    top = result[0]
    if top["prob"] < 0.5:
        return {"message": "Please attach domain-specific image", "confidence": top["prob"]}
    return {"class": top["class"], "confidence": top["prob"], "top_k": result}

def get_metrics():
    return METRICS
