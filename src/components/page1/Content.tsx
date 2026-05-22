import Footer from "./Footer";

export default function Content() {
  return (
    <>
      <Blocs />

      <Video />

      <Footer />
    </>
  );
}

function Blocs() {
  return (
    <>
      <section className="content">
        <div className="explication">
          <h1>Ou suis-je arriver ?</h1>

          <p>
            Trois frères se baladaient tranquillement dans une forêt quand ils
            tombèrent face à un mystérieux magicien maléfique. Avant même qu’ils
            puissent réagir, le sorcier lança un sort qui les transforma en
            cubes : le plus grand devint vert, celui du milieu jaune et le plus
            petit rouge. Puis, d’un geste de magie, il les envoya au fond d’une
            sombre grotte. Perdus et prisonniers de cette immense caverne, les
            trois frères doivent maintenant avancer ensemble, éviter les pièges
            et trouver la sortie pour briser la malédiction et redevenir
            humains.
          </p>
        </div>

        <div className="explication">
          <h1>Que faire maintenant ?</h1>

          <p>
            Vous êtes actuellement sur le site de Tilt-Studio, l’endroit qui
            regroupe tout ce dont vous avez besoin pour accéder au jeu et à la
            communauté. Vous êtes libre d’explorer le site et de profiter de
            tout son contenu comme vous le souhaitez.
          </p>
        </div>
      </section>
    </>
  );
}

function Video() {
  return (
    <>
      <section className="video">
        <p className="videotitle">
          Voici une vidéo de présentation créée par la communauté.
        </p>

        <iframe
          className="vdoy"
          width="560"
          height="315"
          src="https://www.youtube.com/embed/5vHEAVVTFzY?si=cAxX41gyH97NceWW"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        ></iframe>
      </section>
    </>
  );
}
