import React from 'react';
import Special from './Special';

const Cusin = ({name, asset}) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name === "Tom Tom" && <Special asset={asset}/>
            }
        </div>
    );
};

export default Cusin;