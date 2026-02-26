export default function Projects() {
  const projects = [
    {
      title: "Gloommy",
      tech: "Cross-Modal RAG, Gemini 2.5, Next.js",
      desc: "Pinterest for your AI. A platform enabling users to curate visual assets that actively guide the style and tone of new generations.",
      link: "https://gloommy.vercel.app/",
      github: "https://github.com/krishnarathore12/gloommy",
    },
    {
      title: "Manimator",
      tech: "Agno AGI, Qwen-3, FastAPI",
      desc: "Automated Manim animation generator. Converts prompts into executable mathematical animation code using multi-agent systems.",
      link: "https://manimator-alpha.vercel.app/",
      github: "https://github.com/krishnarathore12/manimator",
    },
    {
      title: "M3C-TAC",
      tech: "PyTorch, CLIP, Continual Learning",
      desc: "Framework for multimodal meme classification achieving 82.27% accuracy on offensive content detection.",
      link: "https://drive.google.com/file/d/1pdLVleJA6pE3hmLlGpkUT72TNHOUOS7D/view",
    },
    {
      title: "Keyring",
      tech: "Tauri, React, TypeScript",
      desc: "A fast, lightweight cross-platform desktop utility application providing quick access to tools via global hotkeys.",
      link: "https://drive.google.com/file/d/1Kwg6n09SOmPZCTPlRVNV-D1WmowBZSpj/view?usp=sharing",
      github: "https://github.com/krishnarathore12/Keyring",
    },
    {
      title: "Unrot",
      tech: "Expo React Native, Python",
      desc: "A full-stack application for real-time news aggregation and dynamic, interactive quiz generation based on custom topics.",
      link: "https://drive.google.com/file/d/1iyB6BOYL8UZ9W3OyFDTZ-HByDTmkC3ud/view?usp=sharing",
      github: "https://github.com/krishnarathore12/unrot",
    },
    {
      title: "Manimator CLI",
      tech: "Python, LLMs, Manim",
      desc: "A CLI tool to generate polished mathematical animations from plain-English prompts using multi-agent systems.",
      link: "https://y-three-mu-63.vercel.app/",
      github: "https://github.com/krishnarathore12/manimator-cli",
    }
  ];

  return (
    <div>
      <h2 className="text-lg font-bold mb-6">_projects</h2>
      <div className="grid gap-6">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
              <h3 className="font-bold text-bold">{p.title}</h3>
              <span className="project-tech">
                {p.tech}
              </span>
            </div>
            <p className="text-sm text-muted mb-4">{p.desc}</p>
            <div className="flex gap-4">
              {p.link && (
                <a href={p.link} target="_blank" className="project-link">
                  {p.link.includes('drive.google.com') ? 'demo ->' : 'web link ->'}
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" className="project-link">
                  github -&gt;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}