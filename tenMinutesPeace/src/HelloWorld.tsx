import { zColor } from "@remotion/zod-types";
import {
  Img,
  Audio,
  AbsoluteFill,
  interpolate,
  // spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { z } from "zod";

export const myCompSchema = z.object({
  titleText: z.string(),
  titleColor: zColor(),
  logoColor1: zColor(),
  logoColor2: zColor(),
});

export const HelloWorld: React.FC<z.infer<typeof myCompSchema>> = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Fade out the animation at the end
  const opacity = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames - 15],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  function getImageOpacity(
    frame: number,
    fadeInStart: number,
    fadeInEnd: number,
  ) {
    const fadeIn = interpolate(
      frame,
      [fadeInStart, fadeInStart + 100],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      },
    );

    const fadeOut = interpolate(frame, [fadeInEnd - 100, fadeInEnd], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return Math.min(fadeIn, fadeOut);
  }

  const audioFilesMap = [
    {
      start: 0,
      end: 1800,
      src: staticFile("monkInLake.wav"),
      durationInFrames: 1800,
    },
    {
      start: 1800,
      end: 4980,
      src: staticFile("monkInLake-2.mp3"),
      durationInFrames: 3180,
    },
    {
      start: 4970,
      end: 6500,
      src: staticFile("monkInLake-1.mp3"),
      durationInFrames: 1530,
    },
    {
      start: 6500,
      end: 8300,
      src: staticFile("monkInLake.wav"),
      durationInFrames: 1800,
    },
    {
      start: 8300,
      end: 11480,
      src: staticFile("monkInLake-2.mp3"),
      durationInFrames: 3180,
    },
    {
      start: 11480,
      end: 13000,
      src: staticFile("monkInLake-1.mp3"),
      durationInFrames: 1530,
    },
    {
      start: 13000,
      end: 14800,
      src: staticFile("monkInLake.wav"),
      durationInFrames: 1800,
    },
    {
      start: 14800,
      end: 17980,
      src: staticFile("monkInLake-2.mp3"),
      durationInFrames: 3180,
    },
    {
      start: 17980,
      end: 20000,
      src: staticFile("monkInLake-1.mp3"),
      durationInFrames: 2020,
    },
  ];

  const imagesMap = [
    "monkInLake.jpg",
    "monkInLake-1.jpg",
    "monkInLake-2.jpg",
    "monkInLake-3.jpg",
    "monkInLake-4.jpg",
  ];

  // A <AbsoluteFill> is just a absolutely positioned <div>!
  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          color: "white",
          fontSize: 50,
          fontWeight: "bold",
          opacity: 0.5,
          textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
          zIndex: 10,
        }}
      >
        @musicRelaxo
      </div>
      <AbsoluteFill style={{ opacity }}>
        <Audio src={staticFile("water-1.ogg")} volume={1.5} />
        <AbsoluteFill>
          {imagesMap.map((image, index) => {
            const start = index * 3900; // Start each image 3900 frames apart
            const end = start + 3900; // Each image lasts 3900 frames
            return (
              <Sequence key={index} from={start} durationInFrames={end - start}>
                {index % 2 === 0 && (
                  <Audio src={staticFile("water.mp3")} volume={1.5} />
                )}
                <Img
                  src={staticFile(image)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: getImageOpacity(frame, start, end),
                  }}
                />
              </Sequence>
            );
          })}

          {audioFilesMap.map((audio, index) => {
            return (
              <Sequence
                key={index}
                from={audio.start}
                durationInFrames={audio.durationInFrames}
              >
                <Audio src={audio.src} />
              </Sequence>
            );
          })}

          <Sequence from={19400}>
            <Audio src={staticFile("water.mp3")} volume={1.5} />
            <Img
              src={staticFile("channel-wp.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: interpolate(frame, [19400, 19529], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            />

            <div className="flex gap-6 items-center justify-center w-full h-[400px] absolute top-4/5 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Img
                src={staticFile("channel-dp.jpg")}
                style={{
                  width: "400px",
                  borderRadius: "50%",
                  objectFit: "contain",
                  opacity: interpolate(frame, [19450, 19629], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              />
              <span
                className="flex flex-col"
                style={{
                  fontSize: 45,
                  fontWeight: "bold",
                  textAlign: "center",
                  verticalAlign: "middle",
                  opacity: interpolate(frame, [19450, 19629], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                Music to Relax
                <span style={{ fontSize: 30, opacity: 0.7 }}>@musicRelaxo</span>
                <span style={{ fontSize: 20, opacity: 0.7 }}>
                  <button
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#FF0000",
                      color: "white",
                      border: "none",
                      borderRadius: "10px",
                      cursor: "pointer",
                      marginTop: "20px",
                    }}
                    onClick={() => {
                      window.open(
                        "https://www.youtube.com/@MusicToRelax",
                        "_blank",
                      );
                    }}
                  >
                    Subscribe
                  </button>
                </span>
              </span>
            </div>
          </Sequence>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
