// Update these constants with your full name and roll number before submission
const STUDENT_NAME = 'Aaditya Choudhary';
const ROLL_NUMBER = '2500320100002';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>Campus Lost &amp; Found Portal</span>
        <span>
          Submitted by: <strong>{STUDENT_NAME}</strong> | Roll No:{' '}
          <strong>{ROLL_NUMBER}</strong>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
