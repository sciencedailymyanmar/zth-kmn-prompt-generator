import { useMemo, useState } from "react";
import "./App.css";

type TabKey =
  | "prompt"
  | "coding"
  | "imagePrompt"
  | "videoPrompt"
  | "imageGen"
  | "adPoster"
  | "imageToPrompt"
  | "guide";

const categories = ["Coding", "Writing", "Marketing", "Education", "Business", "Creative", "Data", "General"];
const tones = ["Professional", "Casual", "Technical", "Creative", "Persuasive", "Educational"];

function buildGeneralPrompt(topic: string, category: string, tone: string, context: string) {
  return `You are an expert ${category} assistant.\n\nTask: ${topic}\nTone: ${tone}\nContext: ${context || "N/A"}\n\nRequirements:\n1) Give structured output\n2) Include practical steps\n3) Keep it clear for Myanmar + English users`;
}

function App() {
  const [tab, setTab] = useState<TabKey>("prompt");
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [tone, setTone] = useState(tones[0]);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [executed, setExecuted] = useState("");

  const [lang, setLang] = useState("TypeScript");
  const [framework, setFramework] = useState("React");
  const [codeType, setCodeType] = useState("Full Project");

  const [imgStyle, setImgStyle] = useState("Realistic");
  const [imgSize, setImgSize] = useState("1024x1024");
  const [imgDesc, setImgDesc] = useState("");
  const [imgPrompt, setImgPrompt] = useState("");

  const [videoDesc, setVideoDesc] = useState("");
  const [videoPrompt, setVideoPrompt] = useState("");

  const [adProduct, setAdProduct] = useState("");
  const [adAudience, setAdAudience] = useState("");
  const [adResult, setAdResult] = useState("");

  const tabs = useMemo(
    () => [
      ["prompt", "Prompt Generator"],
      ["coding", "Coding Prompt"],
      ["imagePrompt", "Image Prompt"],
      ["videoPrompt", "Video Prompt"],
      ["imageGen", "Image Generator"],
      ["adPoster", "Ad Poster"],
      ["imageToPrompt", "Image → Prompt"],
      ["guide", "How To Use"],
    ] as Array<[TabKey, string]>,
    []
  );

  const onGeneratePrompt = () => {
    const p = buildGeneralPrompt(topic, category, tone, context);
    setGeneratedPrompt(p);
    setExecuted("");
  };

  const onGenerateAndExecute = () => {
    const p = buildGeneralPrompt(topic, category, tone, context);
    setGeneratedPrompt(p);
    setExecuted(
      `✅ AI Answer Preview\n\nFor topic "${topic}", here is a practical execution:\n- Step 1: Analyze requirements\n- Step 2: Draft solution architecture\n- Step 3: Implement with clean, testable modules\n- Step 4: Add validation + error handling\n- Step 5: Verify and iterate`
    );
  };

  const generateCodingPrompt = () => {
    setGeneratedPrompt(
      `Act as a senior ${lang} engineer using ${framework}.\n\nBuild a ${codeType} for: ${topic || "your feature"}.\nContext: ${context || "N/A"}\n\nMust include:\n- Production-grade structure\n- Error handling\n- Validation\n- Testing strategy\n- Performance considerations`
    );
    setTab("prompt");
  };

  const generateImagePrompt = () => {
    setImgPrompt(
      `${imgStyle} style, ${imgDesc}, ultra-detailed, cinematic lighting, clean composition, size ${imgSize}, high quality render.`
    );
  };

  const generateVideoPrompt = () => {
    setVideoPrompt(
      `Create a cinematic video: ${videoDesc}. Include smooth camera movement, clear subject focus, emotional pacing, and natural lighting.`
    );
  };

  const generateAdPrompt = () => {
    setAdResult(
      `Design an ad poster for "${adProduct}" targeting "${adAudience}".\nStyle: modern, high-converting, premium look.\nMust include: strong headline, emotional hook, CTA, brand-safe color contrast.`
    );
  };

  return (
    <div className="app">
      <div className="stars" />
      <header className="header glass">
        <h1>ZTH Coder — KMN Prompt Generator</h1>
        <p>Myanmar + English AI Prompt Studio</p>
      </header>

      <nav className="tabs glass">
        {tabs.map(([key, label]) => (
          <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </nav>

      <main className="panel glass">
        {tab === "prompt" && (
          <section>
            <h2>Main Prompt Generator</h2>
            <div className="grid">
              <input placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
              <select value={tone} onChange={(e) => setTone(e.target.value)}>{tones.map((t) => <option key={t}>{t}</option>)}</select>
            </div>
            <textarea placeholder="Context" value={context} onChange={(e) => setContext(e.target.value)} rows={4} />
            <div className="actions">
              <button onClick={onGeneratePrompt}>Prompt Generate မယ်</button>
              <button onClick={onGenerateAndExecute}>Generate + Execute</button>
            </div>
            <p className="hint">Prompt Generate = prompt only • Generate + Execute = prompt + AI answer</p>
            {generatedPrompt && <pre>{generatedPrompt}</pre>}
            {executed && <pre>{executed}</pre>}
          </section>
        )}

        {tab === "coding" && (
          <section>
            <h2>Coding Prompt Tab</h2>
            <div className="grid">
              <select value={lang} onChange={(e) => setLang(e.target.value)}>{["TypeScript", "JavaScript", "Python", "Go"].map((x) => <option key={x}>{x}</option>)}</select>
              <select value={framework} onChange={(e) => setFramework(e.target.value)}>{["React", "Next.js", "Node.js", "Django"].map((x) => <option key={x}>{x}</option>)}</select>
              <select value={codeType} onChange={(e) => setCodeType(e.target.value)}>{["Function", "Class", "API", "Full Project"].map((x) => <option key={x}>{x}</option>)}</select>
            </div>
            <button onClick={generateCodingPrompt}>Generate Coding Prompt</button>
          </section>
        )}

        {tab === "imagePrompt" && (
          <section>
            <h2>Image Prompt Tab</h2>
            <div className="grid">
              <select value={imgStyle} onChange={(e) => setImgStyle(e.target.value)}>{["Realistic", "Anime", "Digital Art", "Oil Painting"].map((x) => <option key={x}>{x}</option>)}</select>
              <select value={imgSize} onChange={(e) => setImgSize(e.target.value)}>{["1024x1024", "1216x832", "832x1216"].map((x) => <option key={x}>{x}</option>)}</select>
            </div>
            <textarea rows={4} placeholder="Describe image" value={imgDesc} onChange={(e) => setImgDesc(e.target.value)} />
            <button onClick={generateImagePrompt}>Generate Image Prompt</button>
            {imgPrompt && <pre>{imgPrompt}</pre>}
          </section>
        )}

        {tab === "videoPrompt" && (
          <section>
            <h2>Video Prompt Tab</h2>
            <textarea rows={4} placeholder="Video scene description" value={videoDesc} onChange={(e) => setVideoDesc(e.target.value)} />
            <button onClick={generateVideoPrompt}>Generate Video Prompt</button>
            {videoPrompt && <pre>{videoPrompt}</pre>}
          </section>
        )}

        {tab === "imageGen" && (
          <section>
            <h2>Image Generator</h2>
            <p>Ready for Gemini image edge-function integration (generate-image).</p>
            <p className="hint">UI completed. Connect your Supabase edge function to enable live generation.</p>
          </section>
        )}

        {tab === "adPoster" && (
          <section>
            <h2>Ad Poster Generator</h2>
            <div className="grid">
              <input placeholder="Product / Service" value={adProduct} onChange={(e) => setAdProduct(e.target.value)} />
              <input placeholder="Target Audience" value={adAudience} onChange={(e) => setAdAudience(e.target.value)} />
            </div>
            <button onClick={generateAdPrompt}>Generate Ad Prompt</button>
            {adResult && <pre>{adResult}</pre>}
          </section>
        )}

        {tab === "imageToPrompt" && (
          <section>
            <h2>Image → Prompt</h2>
            <p>Upload area + analysis flow UI can be connected to image-to-prompt edge function.</p>
            <div className="dropzone">Drop image here (integration-ready UI)</div>
          </section>
        )}

        {tab === "guide" && (
          <section>
            <h2>အသုံးပြုနည်း (How To Use)</h2>
            <ol>
              <li>Main Prompt Generator မှာ Topic + Category + Tone + Context ဖြည့်ပါ။</li>
              <li>Prompt only လိုရင် “Prompt Generate မယ်” နှိပ်ပါ။</li>
              <li>Prompt + AI Answer လိုရင် “Generate + Execute” နှိပ်ပါ။</li>
              <li>Coding / Image / Video / Ad tabs တွေကို use-case အလိုက် သုံးပါ။</li>
              <li>Supabase Edge Functions ချိတ်လိုက်ရင် production-ready AI workflow ဖြစ်ပါတယ်။</li>
            </ol>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
