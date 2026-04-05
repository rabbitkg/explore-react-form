import React from 'react';
import Cusin from './Cusin';

const Uncle = () => {
    return (
        <div>
            <h3>Uncle</h3>
            <section className='flex'>
                <Cusin name='Rafsan'/>
                <Cusin name='Japsha'/>
            </section>
        </div>
    );
};

export default Uncle;