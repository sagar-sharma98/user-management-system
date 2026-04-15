const LoadingView = ({ text = "Loading..." }) => {
  return (
    <div className="center-box">
      <div className="loading-card">
        <div className="loader-circle"></div>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default LoadingView;
