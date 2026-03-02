const Card = (props) => {

  return (
    <div className={'Card ' + props.type}>
      <h3>{props.title}</h3>
      <p>{props.info}</p>

      <a href={props.link} target="_blank" rel="noreferrer">
        <button>Learn More</button>
      </a>
    </div>
  )
}

export default Card
