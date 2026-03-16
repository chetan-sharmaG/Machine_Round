import React, { useEffect, useRef, useState } from "react";

const useDebounceCopy = (val, delay) => {

	const [debouncedValue,setDebounceValue] = useState(null);
	useEffect(()=>{
		let timer = setTimeout(()=>setDebounceValue(val),delay);
		return ()=>{
			clearTimeout(timer)
		}
	},[val])
	return debouncedValue
};

export default useDebounceCopy;
