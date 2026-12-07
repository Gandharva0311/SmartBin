import { useState } from "react";
import { BrainCircuit, ImagePlus, Sparkles, Recycle } from "lucide-react";

export default function WasteAI() {
  const [fileName, setFileName] = useState("");
  return (
    <>
      <div className="page-intro"><div><p className="eyebrow">INTELLIGENT WASTE ASSISTANT</p><h2>AI waste classification</h2><p className="subtle">Help citizens understand which waste category an item may belong to.</p></div><span className="coming-pill"><Sparkles size={15} /> AI module planned</span></div>
      <section className="ai-layout">
        <article className="panel upload-panel">
          <div className="ai-heading-icon"><BrainCircuit size={24} /></div>
          <h3>Identify your waste</h3>
          <p className="subtle">Upload a clear photo of one item. The real image-classification model will be connected in a later phase.</p>
          <label className="upload-zone">
            <ImagePlus size={30} />
            <strong>{fileName || "Choose an image to get started"}</strong>
            <span>PNG, JPG or WEBP</span>
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
          </label>
          <button className="primary-button full-button" disabled={!fileName} onClick={() => alert("Image upload UI is ready. AI inference will be implemented in a later phase.")}>Prepare image for analysis</button>
          <p className="privacy-note">Prototype note: this starter only selects a local file. It does not upload or analyze your image.</p>
        </article>
        <article className="panel categories-panel">
          <h3>Waste categories</h3>
          <p className="subtle">The classifier will suggest one of these categories.</p>
          <div className="category-item"><span className="category-emoji organic">🍃</span><div><strong>Organic</strong><small>Fruit peels, food scraps, leaves</small></div></div>
          <div className="category-item"><span className="category-emoji recycle">♻️</span><div><strong>Recyclable</strong><small>Clean paper, cardboard, eligible plastics</small></div></div>
          <div className="category-item"><span className="category-emoji general">🗑️</span><div><strong>General</strong><small>Non-recyclable everyday waste</small></div></div>
          <div className="category-item"><span className="category-emoji special">⚠️</span><div><strong>Special handling</strong><small>Items requiring separate local collection rules</small></div></div>
        </article>
      </section>
    </>
  );
}
