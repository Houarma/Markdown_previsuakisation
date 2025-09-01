import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import Markdown from 'marked-react';
import './App.css';

function App() {
	const [prev, setPrev] = useState('');
	const content = useRef();
	useEffect(() => {
		if (content.current) {
			content.current.focus();
		}
		onChangeHandler();
	}, []);
	const onChangeHandler = () => setPrev(content.current.value);
	return (
		<>
			<div className="app">
				<div className="elements">
					<textarea
						rows={30}
						ref={content}
						className="element"
						onChange={onChangeHandler}
						defaultValue="# `Prévisualisateur - Haphiz`&#13;### Oh ! De la magie !&#13;En réalité, pas vraiment : ceci s'appelle du markdown, et ce projet réalisé entièrement avec React permet de le transformer en *HTML* !&#13;&#13;### Cas d'utilisation&#13;* *italique*&#13;* **gras**&#13;* `monospace`&#13;* ~~barré~~&#13;* # h1&#13;* ## h2&#13;* ### h3&#13;* #### etc&#13;[Haphiz Ouarma](https://google.com)"
					></textarea>
					<div className="element">
						<Markdown>{prev}</Markdown>
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
