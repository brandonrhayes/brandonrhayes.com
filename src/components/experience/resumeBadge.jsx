import "./badge.scss";
import CV from "../../assets/files/Brandon Hayes - Lead PM - 260114.pdf";
import { FaFileDownload } from "react-icons/fa";

const ResumeBadge = () => {
  return (
    <a href={CV} download className="resume-badge">
      <div className="top-header">
        <span className="resume-badge__kicker">PDF</span>
      </div>
      <div className="resume-badge__body">
        <span className="resume-badge__icon" aria-hidden="true">
          <FaFileDownload />
        </span>
        <div>
          <div className="resume-badge__name">Résumé</div>
          <div className="resume-badge__meta">Download</div>
        </div>
      </div>
    </a>
  );
};

export default ResumeBadge;
