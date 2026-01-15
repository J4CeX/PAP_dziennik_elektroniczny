import React, { useEffect, useState } from 'react';
import { parentService } from '../../services/api';

const ParentsPanel = () => {
    const [parents, setParents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchParents = async () => {
            try {
                const response = await parentService.getAll();
                setParents(response.data);
            } catch (err) {
                setError('Błąd podczas ładowania rodziców.');
            } finally {
                setLoading(false);
            }
        };

        fetchParents();
    }, []);

    if (loading) {
        return <p>Ładowanie rodziców...</p>;
    }
    if (error) {
        return <p>{error}</p>;
    }
    return (
        <div>
            <h2>Panel Rodziców</h2>
            {/* <ParentList parents={parents} /> */}
        </div>
    );
}

export default ParentsPanel;