import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h4>Hello 👋 I'm</h4>

        <h1>Sula Nithin Kumar</h1>

        <TypeAnimation
          sequence={[
            "Software Developer",
            2000,
            "Java Developer",
            2000,
            "Python Developer",
            2000,
            "AI & ML Enthusiast",
            2000,
            "Cloud Computing Learner",
            2000
          ]}
          speed={50}
          repeat={Infinity}
        />

        <p>
          Computer Science Engineering graduate passionate about
          building scalable software solutions using Java,
          Python, Artificial Intelligence and Cloud Computing.
        </p>

        <div className="buttons">

          <a href="/resume.pdf">
            Resume
          </a>

          <a
            href="https://github.com/sulanithinkumar04"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="/profile.png"
          alt="Profile"
        />

      </div>

    </section>
  );
}