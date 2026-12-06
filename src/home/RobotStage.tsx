/* Loaded only when the unit bay scrolls near: the Spline runtime is large,
   so it never competes with the first paint. */
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

export default function RobotStage() {
  return (
    <>
      <Spotlight className="robot__spot" size={420} />
      <SplineScene scene="/media/spline/arka-unit.splinecode" className="robot__canvas" />
    </>
  );
}
