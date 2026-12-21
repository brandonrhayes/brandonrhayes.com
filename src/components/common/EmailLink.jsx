// The address is assembled in the browser and only put on the link when
// someone hovers, focuses, touches or clicks it. That keeps a plain
// "name@domain" string out of the built files that scrapers read.
const PARTS = ["hello", "brandonrhayes", "com"];

export const emailAddress = () => `${PARTS[0]}@${PARTS[1]}.${PARTS[2]}`;

const reveal = (event) => {
  event.currentTarget.href = `mailto:${emailAddress()}`;
};

const EmailLink = ({ children, ...props }) => (
  <a
    href="#contact"
    // Capture handlers, so a wrapping tooltip that sets its own
    // onMouseEnter or onFocus can't replace them.
    onMouseOverCapture={reveal}
    onFocusCapture={reveal}
    onPointerDownCapture={reveal}
    onClickCapture={reveal}
    {...props}
  >
    {children}
  </a>
);

export default EmailLink;
