import { Composition } from "remotion";
import { MorfIntro, morfIntroSchema } from "./MorfIntro";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MorfIntro"
        component={MorfIntro}
        durationInFrames={5 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        schema={morfIntroSchema}
        defaultProps={{
          title: "Morf",
          subtitle: "Habilidades para mentores que querem escalar",
        }}
      />
    </>
  );
};
