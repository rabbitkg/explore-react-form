import React, { createContext } from 'react';
import GrandPa from './GrandPa';
import './FamelyTree.css'

export const AssetContext = createContext('');

const FamelyTree = () => {

    const asset = 'diamond';
    const newAsset = 'gold';

    return (
        <div className='family-tree'>
            <h2>Family Tree</h2>
            <AssetContext.Provider value={newAsset}>
                <GrandPa asset={asset}/>
            </AssetContext.Provider>
        </div>
    );
};

export default FamelyTree;