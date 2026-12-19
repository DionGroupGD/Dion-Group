import cv2, numpy as np

def pushpull(img, known):
    H, W = known.shape
    lv = []; I = img * known[..., None]; Wt = known.astype(np.float32)
    while min(I.shape[:2]) > 4:
        lv.append((I, Wt))
        h, w = I.shape[:2]; nh, nw = (h + 1) // 2, (w + 1) // 2
        I = cv2.resize(cv2.copyMakeBorder(I, 0, nh * 2 - h, 0, nw * 2 - w, cv2.BORDER_REPLICATE), (nw, nh), interpolation=cv2.INTER_AREA)
        Wt = cv2.resize(cv2.copyMakeBorder(Wt, 0, nh * 2 - h, 0, nw * 2 - w, cv2.BORDER_REPLICATE), (nw, nh), interpolation=cv2.INTER_AREA)
    C = I / np.maximum(Wt, 1e-6)[..., None]
    for I, Wt in reversed(lv):
        h, w = I.shape[:2]
        up = cv2.resize(C, (w, h), interpolation=cv2.INTER_LINEAR)
        est = I / np.maximum(Wt, 1e-6)[..., None]
        a = np.clip(Wt * 1.0, 0, 1)[..., None]
        C = a * est + (1 - a) * up
    return np.where(known[..., None], img, C)

