const linkedin = "https://www.linkedin.com/in/kunal-borkar-7542a01b4";

export default function Home() {
  return (
    <main>
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="#home">Kunal<span>'s </span>Multi Language Portfolio</a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#languages">Languages</a>
          <a href="#approach">My approach</a>
          <a className="navCta" href={linkedin} target="_blank" rel="noreferrer">Connect <span>↗</span></a>
        </div>
      </nav>

      <section className="hero wrap" id="home">
        <div className="heroCopy">
          <div className="eyebrow"><span className="eyebrowDot" /> TRAINER · LANGUAGE ENTHUSIAST</div>
          <h1>Language opens<br />a world of <em>possibilities.</em></h1>
          <p className="heroText">Hello, I’m <strong>Kunal M. Borkar</strong> — a Trainer with a keen interest in languages, communication, and the cultures that connect us.</p>
          <div className="heroActions">
            <a className="button buttonDark" href="#languages">Explore my languages <span>↓</span></a>
            <a className="textLink" href={linkedin} target="_blank" rel="noreferrer">View LinkedIn <span>↗</span></a>
          </div>
          <div className="heroMeta"><span>BASED IN INDIA</span><i /> <span>ALWAYS LEARNING</span></div>
        </div>
        <div className="heroArt" aria-label="Spanish and Japanese language themed graphic">
          <div className="artCircle circleOne" />
          <div className="artCircle circleTwo" />
          <div className="languageCard spanishCard">
            <span className="cardLabel">01 / ESPAÑOL</span>
            <span className="bigWord">Hola<span>.</span></span>
            <span className="cardSub">A new way to say hello.</span>
            <span className="cardFlag">ES</span>
          </div>
          <div className="languageCard japaneseCard">
            <span className="cardLabel">02 / 日本語</span>
            <span className="kanji">こんにちは</span>
            <span className="cardSub">Konnichiwa · Hello</span>
            <span className="jpMark">日</span>
          </div>
          <div className="artNote">WORDS CONNECT WORLDS <span>✳</span></div>
        </div>
      </section>

      <section className="ticker" aria-label="Languages">
        <div className="tickerInner"><span>SPANISH</span><b>✳</b><span>JAPANESE</span><b>✳</b><span>COMMUNICATION</span><b>✳</b><span>CULTURE</span><b>✳</b><span>SPANISH</span><b>✳</b><span>JAPANESE</span></div>
      </section>

      <section className="section wrap about" id="about">
        <div className="sectionTag">01 — A LITTLE ABOUT ME</div>
        <div className="aboutGrid">
          <h2>Curiosity is the<br />start of every <em>conversation.</em></h2>
          <div className="aboutBody">
            <p>I’m Kunal M. Borkar, a Trainer who believes that learning a language is about more than vocabulary and grammar. It is about understanding people, discovering cultures, and building confidence to communicate.</p>
            <p>This space highlights my interest and skills in <strong>Spanish</strong> and <strong>Japanese</strong> — two languages that continue to inspire my learning journey.</p>
            <div className="signature">Kunal M. Borkar <span>— Trainer</span></div>
          </div>
        </div>
      </section>

      <section className="section languageSection" id="languages">
        <div className="wrap">
          <div className="sectionTag">02 — LANGUAGE INTERESTS & SKILLS</div>
          <div className="sectionHeading">
            <h2>Two languages.<br /><em>Endless perspectives.</em></h2>
            <p>Every language carries its own rhythm, expressions, and view of the world. Here are the two languages featured in my portfolio.</p>
          </div>
          <div className="languageGrid">
            <article className="languagePanel spanishPanel">
              <div className="panelTop"><span>01 / LANGUAGE</span><span className="flagBadge">ES</span></div>
              <div className="spanishDecor">¡</div>
              <h3>Spanish</h3>
              <p className="nativeName">Español</p>
              <p className="panelDescription">A vibrant language spoken across many countries, rich in expression, culture, and connection.</p>
              <div className="panelBottom"><span>HOLA · GRACIAS · VAMOS</span><span>↗</span></div>
            </article>
            <article className="languagePanel japanesePanel">
              <div className="panelTop"><span>02 / LANGUAGE</span><span className="flagBadge jpBadge">JP</span></div>
              <div className="japaneseDecor">あ</div>
              <h3>Japanese</h3>
              <p className="nativeName">日本語 · Nihongo</p>
              <p className="panelDescription">A fascinating language shaped by unique writing systems, thoughtful expressions, and deep cultural traditions.</p>
              <div className="panelBottom"><span>こんにちは · ありがとう · 未来</span><span>↗</span></div>
            </article>
          </div>
          <p className="smallNote">Proficiency levels, certifications, and learning milestones can be added here as you share the details.</p>
        </div>
      </section>

      <section className="section wrap approach" id="approach">
        <div className="sectionTag">03 — MY APPROACH</div>
        <div className="approachGrid">
          <h2>Learn with purpose.<br /><em>Connect with confidence.</em></h2>
          <div className="approachCards">
            <div className="approachItem"><span>01</span><div><h3>Communication first</h3><p>Focus on using language to express ideas and connect with people.</p></div></div>
            <div className="approachItem"><span>02</span><div><h3>Culture matters</h3><p>Explore the customs and context that make every language unique.</p></div></div>
            <div className="approachItem"><span>03</span><div><h3>Keep growing</h3><p>Stay curious, practise consistently, and celebrate progress.</p></div></div>
          </div>
        </div>
      </section>

      <section className="contactSection">
        <div className="wrap contactInner">
          <div className="sectionTag">04 — LET’S CONNECT</div>
          <h2>Good conversations<br />start with <em>hello.</em></h2>
          <p>Interested in languages, learning, or exchanging ideas? Let’s connect.</p>
          <a className="button buttonLight" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a>
        </div>
      </section>

      <footer className="footer wrap">
        <a className="brand" href="#home">K<span>.</span>B</a>
        <span>© {new Date().getFullYear()} Kunal M. Borkar</span>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </footer>
    </main>
  );
}
