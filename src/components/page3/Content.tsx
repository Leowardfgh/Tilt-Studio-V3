import Button from "@mui/material/Button";

export default function Content() {
  return (
    <>
      <section className="jeu">
        <iframe
          className="jh"
          src="./the _block_game (0.45 html version)/index.html"
        ></iframe>
      </section>
      <Button
        id="btnj"
        onClick={() => {
          const iframe = document.querySelector("iframe");

          if (!iframe) {
            return;
          }

          if (iframe.requestFullscreen) {
            iframe.requestFullscreen();
          }
        }}
      >
        Grand écran ?
      </Button>
    </>
  );
}
