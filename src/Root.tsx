import { Composition, Still } from "remotion";
import { Banner } from "./promo/Banner";
import { PageCover, PageProfile } from "./promo/Page";
import { PageCover2 } from "./promo/Cover2";
import { DarkDemo, LooksDemo, LOOKS_TOTAL } from "./promo/Looks";
import { CAST_SIZE, CastSheet } from "./promo/CastSheet";
import { Starter, STARTER_TOTAL, starterMetadata } from "./templates/Starter";
import { FreshCoP1, FC1_TOTAL } from "./stories/freshco/FreshCoP1";
import { FreshCoP2B, FC2B_TOTAL } from "./stories/freshco/FreshCoP2B";
import { LastTrainP1, LT1_TOTAL } from "./stories/last-train/LastTrainP1";
import { LastTrainP2B, LT2B_TOTAL } from "./stories/last-train/LastTrainP2B";
import { LastTrainP3A, LT3A_TOTAL } from "./stories/last-train/LastTrainP3A";
import { LastTrainP3B, LT3B_TOTAL } from "./stories/last-train/LastTrainP3B";
import { BagongTaon, BT_TOTAL } from "./stories/bt/BagongTaon";
import { Senyas, SY_TOTAL } from "./stories/sy/Senyas";
import { Jomar, JM_TOTAL } from "./stories/jm/Jomar";
import { Utang, UN_TOTAL } from "./stories/un/Utang";
import { ParaPo, PJ_TOTAL } from "./stories/pj/ParaPo";
import { MalapitLang, ML_TOTAL } from "./stories/ml/MalapitLang";
import { TabiTabi, TT_TOTAL } from "./stories/tt/TabiTabi";
import { YoYoNiPedro, YY_TOTAL } from "./stories/yy/YoYoNiPedro";
import { IsangDaangTaon, DT_TOTAL } from "./stories/dt/IsangDaangTaon";
import { StarterFinisher, SF_TOTAL } from "./stories/sf/StarterFinisher";
import { KareraSaHagdan, HD_TOTAL } from "./stories/hd/KareraSaHagdan";
import { TawidIlog, TI_TOTAL } from "./stories/ti/TawidIlog";

/** Every episode is a 1080x1920 (9:16) composition at 30 fps. Add new episodes here. */
const SHORT = { fps: 30, width: 1080, height: 1920 } as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LastTrain-P1" component={LastTrainP1} durationInFrames={LT1_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P2B" component={LastTrainP2B} durationInFrames={LT2B_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3A" component={LastTrainP3A} durationInFrames={LT3A_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3B" component={LastTrainP3B} durationInFrames={LT3B_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P1" component={FreshCoP1} durationInFrames={FC1_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P2B" component={FreshCoP2B} durationInFrames={FC2B_TOTAL} {...SHORT} />
    {/* Tagalog trivia shorts */}
    <Composition id="BagongTaon" component={BagongTaon} durationInFrames={BT_TOTAL} {...SHORT} />
    <Composition id="Senyas" component={Senyas} durationInFrames={SY_TOTAL} {...SHORT} />
    <Composition id="Jomar" component={Jomar} durationInFrames={JM_TOTAL} {...SHORT} />
    <Composition id="Utang" component={Utang} durationInFrames={UN_TOTAL} {...SHORT} />
    <Composition id="ParaPo" component={ParaPo} durationInFrames={PJ_TOTAL} {...SHORT} />
    <Composition id="MalapitLang" component={MalapitLang} durationInFrames={ML_TOTAL} {...SHORT} />
    {/* Format-agnostic starter: --props='{"format":"horizontal"}' or "square" */}
    <Composition id="Starter" component={Starter} durationInFrames={STARTER_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ format: "vertical" as const }} calculateMetadata={starterMetadata} />
    <Still id="Banner" component={Banner} width={1280} height={640} />
    <Still id="PageProfile" component={PageProfile} width={1080} height={1080} />
    <Still id="PageCover2" component={PageCover2} width={1640} height={624} />
    <Composition id="PageCover" component={PageCover} durationInFrames={90} fps={30} width={1640} height={624} />
    {/* Sampler of the two cinematic styles (makasaysayan, pop) */}
    <Composition id="LooksDemo" component={LooksDemo} durationInFrames={LOOKS_TOTAL} {...SHORT} />
    <Composition id="TabiTabi" component={TabiTabi} durationInFrames={TT_TOTAL} {...SHORT} />
    <Composition id="YoYoNiPedro" component={YoYoNiPedro} durationInFrames={YY_TOTAL} {...SHORT} />
    <Composition id="IsangDaangTaon" component={IsangDaangTaon} durationInFrames={DT_TOTAL} {...SHORT} />
    <Composition id="StarterFinisher" component={StarterFinisher} durationInFrames={SF_TOTAL} {...SHORT} />
    <Composition id="KareraSaHagdan" component={KareraSaHagdan} durationInFrames={HD_TOTAL} {...SHORT} />
    <Composition id="TawidIlog" component={TawidIlog} durationInFrames={TI_TOTAL} {...SHORT} />
    <Composition id="DarkDemo" component={DarkDemo} durationInFrames={30} {...SHORT} />
    {/* Every character in src/kit/cast.json; the Studio cuts this into portraits */}
    <Still id="CastSheet" component={CastSheet} {...CAST_SIZE} />
  </>
);
