const cardStyle = {
  border: '1px solid #7c4dff',
  backgroundColor: '#f3e5ff',
  padding: '15px',
  margin: '10px',
  borderRadius: '10px'
};

const titleStyle = {
  color: '#7c4dff',
  textAlign: 'center'
};

const subtitleStyle = {
  color: '#5c6bc0'
};

const paragraphStyle = {
  color: '#455a64',
  lineHeight: '1.5'
};

function StyleCard(props) {
  return (
    <div style={cardStyle}>
      <h1 style={titleStyle}>{props.title}</h1>
      <h2 style={subtitleStyle}>{props.subtitle}</h2>
      <p style={paragraphStyle}>{props.description}</p>
    </div>
  );
}

export default StyleCard;