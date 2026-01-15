'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapLocation } from '@/types/traffic';

interface TrafficMapProps {
  center?: MapLocation;
  zoom?: number;
}

export default function TrafficMap({ 
  center = { lat: 18.5904, lng: 73.7359 }, // Hinjewadi Road, Pune
  zoom = 15 
}: TrafficMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Use Mapbox access token from environment variable
    const accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
    
    console.log('Access token available:', accessToken ? 'Yes' : 'No');
    console.log('Token type:', accessToken?.substring(0, 2));
    
    if (!accessToken) {
      setError('Mapbox access token is not configured. Please add NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN to your .env.local file.');
      setIsLoading(false);
      return;
    }

    // Check if using secret token (sk.) instead of public token (pk.)
    if (accessToken.startsWith('sk.')) {
      setError('You are using a secret token (sk.). Please use a public token (pk.) from your Mapbox account.');
      setIsLoading(false);
      return;
    }

    mapboxgl.accessToken = accessToken;

    try {
      console.log('Initializing map...');
      // Initialize map with standard style
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [center.lng, center.lat],
        zoom: zoom,
      });

      mapRef.current = map;

      map.on('load', () => {
        console.log('Map loaded successfully');
        
        // Add Mapbox Traffic vector source
        map.addSource('mapbox-traffic', {
          type: 'vector',
          url: 'mapbox://mapbox.mapbox-traffic-v1'
        });

        // Define Hinjewadi Road area bounds
        const hinjewadiCoords = [
          [73.7289, 18.5802],
          [73.7351, 18.5857],
          [73.7418, 18.5912],
          [73.7486, 18.5983]
        ];

        // Calculate bounding box for filtering
        const lngs = hinjewadiCoords.map(c => c[0]);
        const lats = hinjewadiCoords.map(c => c[1]);
        const bounds = {
          minLng: Math.min(...lngs) - 0.005,
          maxLng: Math.max(...lngs) + 0.005,
          minLat: Math.min(...lats) - 0.005,
          maxLat: Math.max(...lats) + 0.005
        };

        console.log('Hinjewadi area bounds:', bounds);

        // Add traffic layer with congestion-based coloring
        map.addLayer({
          id: 'hinjewadi-traffic-layer',
          type: 'line',
          source: 'mapbox-traffic',
          'source-layer': 'traffic',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': [
              'match',
              ['get', 'congestion'],
              'low', '#22c55e',      // green
              'moderate', '#eab308', // yellow
              'heavy', '#ef4444',    // red
              'severe', '#7f1d1d',   // dark red
              '#3b82f6'              // default blue
            ],
            'line-width': 8,
            'line-opacity': 0.9
          }
        });

        // Add glow effect for better visibility
        map.addLayer({
          id: 'hinjewadi-traffic-glow',
          type: 'line',
          source: 'mapbox-traffic',
          'source-layer': 'traffic',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#ef4444',
            'line-width': 14,
            'line-opacity': 0.3,
            'line-blur': 8
          }
        }, 'hinjewadi-traffic-layer');

        // Add reference line showing Hinjewadi Road path
        map.addSource('hinjewadi-reference', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: hinjewadiCoords
            }
          }
        });

        map.addLayer({
          id: 'hinjewadi-reference-line',
          type: 'line',
          source: 'hinjewadi-reference',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#dc2626',
            'line-width': 6,
            'line-dasharray': [2, 2],
            'line-opacity': 0.7
          }
        });

        // Add markers at waypoints
        hinjewadiCoords.forEach((coord, index) => {
          const el = document.createElement('div');
          el.style.cssText = `
            width: 20px;
            height: 20px;
            background-color: #dc2626;
            border: 3px solid #fff;
            border-radius: 50%;
            box-shadow: 0 0 15px rgba(220, 38, 38, 0.8);
            cursor: pointer;
          `;
          
          new mapboxgl.Marker(el)
            .setLngLat([coord[0], coord[1]])
            .setPopup(
              new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<div style="padding: 10px; font-family: sans-serif;">
                  <strong style="color: #dc2626;">🚗 Hinjewadi Road</strong><br/>
                  <span style="color: #ef4444; font-weight: bold;">Traffic Monitoring Point ${index + 1}</span><br/>
                  <small>Lat: ${coord[1].toFixed(4)}, Lng: ${coord[0].toFixed(4)}</small>
                </div>`)
            )
            .addTo(map);
        });

        // Click handler to inspect traffic data
        map.on('click', (e) => {
          const features = map.queryRenderedFeatures(e.point, {
            layers: ['hinjewadi-traffic-layer']
          });
          
          console.log('Clicked at:', e.lngLat);
          console.log('Traffic features:', features);
          
          if (features.length > 0) {
            const props = features[0].properties;
            console.log('Traffic properties:', props);
            
            new mapboxgl.Popup()
              .setLngLat(e.lngLat)
              .setHTML(`<div style="padding: 10px; font-family: sans-serif;">
                <strong>${props.name || 'Road'}</strong><br/>
                <span style="color: #ef4444;">Congestion: ${props.congestion || 'unknown'}</span><br/>
                <small>Click to see details</small>
              </div>`)
              .addTo(map);
          }
        });

        // Hover effect
        map.on('mouseenter', 'hinjewadi-traffic-layer', () => {
          map.getCanvas().style.cursor = 'pointer';
        });

        map.on('mouseleave', 'hinjewadi-traffic-layer', () => {
          map.getCanvas().style.cursor = '';
        });

        console.log('✅ Traffic layers added successfully');
        setIsLoading(false);
      });

      map.on('error', (e) => {
        console.error('Mapbox error:', e);
        console.error('Error details:', e.error);
        setError(`Map error: ${e.error?.message || 'Failed to load map. Please check your access token and internet connection.'}`);
        setIsLoading(false);
      });

      // Cleanup
      return () => {
        map.remove();
      };
    } catch (err) {
      console.error('Error initializing map:', err);
      setError('Failed to initialize Mapbox. Please try again.');
      setIsLoading(false);
    }
  }, [center.lat, center.lng, zoom]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Loading map...</p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 z-10 p-6">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md">
            <h3 className="text-red-800 dark:text-red-200 font-semibold mb-2">Error Loading Map</h3>
            <p className="text-red-600 dark:text-red-300 text-sm">{error}</p>
          </div>
        </div>
      )}
      
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
