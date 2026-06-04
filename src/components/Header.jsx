function Header(props) {
  // console.log(props);
  // const user = {}

  // const { title, subtitle } = props;
  // console.log({ title, subtitle });
  // console.log(props);

  return (
    <header className="header">
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
    </header>
  );
}

//Disa rregulla te JSX
//className jo class

//htmlFor jo for

//style = {{color: 'red}}

export default Header;
