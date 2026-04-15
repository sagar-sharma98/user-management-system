const PageHeader = ({ title, description, action }) => {
  return (
    <div className="page-header">
      <div className="page-header-copy">
        <p className="page-overline">Management Console</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action ? <div className="page-header-action">{action}</div> : null}
    </div>
  );
};

export default PageHeader;
