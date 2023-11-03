import React from 'react'
import { useSpring, animated } from '@react-spring/web';

export default function NumberSpring({n}) {
    const { number } = useSpring({
        from: { number: 0 },
        number: n,
        delay: 200,
        config: { mass: 1, tension: 10, frequency: 2 },

    });
    return <animated.div>{number.to((n) => n.toFixed(0))}</animated.div>;
}
