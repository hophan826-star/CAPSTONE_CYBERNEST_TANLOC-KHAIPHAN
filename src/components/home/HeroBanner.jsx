import { VIDEO_BANNER } from "../../utils/constants";
import "./HeroBanner.css";

export default function HeroBanner() {
  // Người dùng tắt hiệu ứng chuyển động trên máy thì video đứng yên ở ảnh chờ
  const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="hero">
      <div className="hero__nen" />
      {/* muted + playsInline là bắt buộc để iPhone, iPad cho video tự phát */}
      <video
        className="hero__video"
        src={VIDEO_BANNER.src}
        poster={VIDEO_BANNER.poster}
        autoPlay={!giamChuyenDong}
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="hero__lop-phu" />

      <div className="container hero__noi-dung">
        <p className="hero__nhan">CyberNest / Việt Nam</p>
        <h1 className="hero__tieu-de">
          Tìm nơi để <em>nghỉ ngơi.</em>
        </h1>
      </div>

      <svg className="hero__song" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path className="hero__song-dai" d="M0 260V120C180 60 360 60 560 110S940 190 1120 130S1340 60 1440 80V260Z" />
        <path
          className="hero__song-vom"
          d="M0 260V170C200 110 420 110 620 160S1000 230 1180 180S1360 120 1440 130V260Z"
        />
      </svg>
    </section>
  );
}
