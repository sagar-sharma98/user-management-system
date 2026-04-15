import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="center-box">
      <h2>Page not found</h2>
      <p>This route is not available in this project.</p>
      <Link to="/" className="primary-button link-button">
        Go Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
