import "./badge.scss";
import CV from "../../assets/files/Brandon Hayes - Lead PM - 260114.pdf";
import { FaFileDownload } from "react-icons/fa";

const ResumeBadge = () => {
  return (
    <a href={CV} download className="resume-badge">
      <span className="resume-badge__logo">
        <FaFileDownload aria-hidden="true" />
        <span>Résumé</span>
      </span>
    </a>
  );
};

export default ResumeBadge;
