import sys, time, numpy as np, cv2, onnxruntime as ort
M = __import__("os").environ["MODELO"]   # el archivo .onnx de Depth Anything V2 Small
o = ort.SessionOptions(); o.intra_op_num_threads = int(__import__("os").environ.get("HILOS", "3"))
s = ort.InferenceSession(M, o, providers=["CPUExecutionProvider"])
for i in s.get_inputs(): print("entra", i.name, i.shape, i.type)
for i in s.get_outputs(): print("sale", i.name, i.shape, i.type)
MED, DES = np.array([.485, .456, .406], np.float32), np.array([.229, .224, .225], np.float32)
def hondo(bgr, w, h):
    x = cv2.resize(bgr, (w, h), interpolation=cv2.INTER_AREA)[..., ::-1].astype(np.float32) / 255; x = ((x - MED) / DES).transpose(2, 0, 1)[None]
    e = s.get_inputs()[0]; x = x.astype(np.float16 if "16" in e.type else np.float32); return s.run(None, {e.name: x})[0].squeeze().astype(np.float32)
if __name__ == "__main__":
    f, sale, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); im = cv2.imread(f); t = time.time(); d = hondo(im, w, h); print("listo", d.shape, d.min(), d.max(), round(time.time() - t, 1), "s")
    np.save(sale + ".npy", d); v = (255 * (d - d.min()) / (d.max() - d.min())).astype(np.uint8); cv2.imwrite(sale + ".jpg", cv2.applyColorMap(v, cv2.COLORMAP_INFERNO))
