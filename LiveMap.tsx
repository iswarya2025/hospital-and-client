import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';

const LiveMap = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    const locationRef = ref(db, 'ships/ship1/location');
    const unsubscribe = onValue(locationRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setLocation(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>Live GPS Location</h2>
      {location ? (
        <p>Latitude: {location.lat}, Longitude: {location.lng}</p>
      ) : (
        <p>Loading...</p>
      )}
      {/* You can add a map component here */}
    </div>
  );
};

export default LiveMap;