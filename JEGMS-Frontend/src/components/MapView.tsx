import { useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, LayersControl, useMap } from 'react-leaflet';
import { LocateFixed, Layers } from 'lucide-react';
import type { Incident, Resource } from '../data/sampleData';

function Recenter({ center }: { center: [number, number] }) { const map = useMap(); map.setView(center, map.getZoom()); return null; }
export default function MapView({ incidents, resources }: { incidents: Incident[]; resources: Resource[] }) {
  const [showIncidents, setShowIncidents] = useState(true); const [showResources, setShowResources] = useState(true);
  const [region, setRegion] = useState('All regions');
  const center: [number, number] = [-0.15, 42.45];
  const filteredIncidents = useMemo(() => incidents.filter(x => region === 'All regions' || x.region === region), [incidents, region]);
  const filteredResources = useMemo(() => resources.filter(x => region === 'All regions' || x.region === region), [resources, region]);
  return <div className="map-layout"><div className="map-toolbar"><div><strong>Jubaland environmental map</strong><span>Illustrative sample locations · verify before official use</span></div><select value={region} onChange={e=>setRegion(e.target.value)}><option>All regions</option><option>Lower Juba</option><option>Middle Juba</option><option>Gedo</option></select></div>
    <div className="map-frame"><MapContainer center={center} zoom={7} scrollWheelZoom className="leaflet-map"><LayersControl position="topright"><LayersControl.BaseLayer checked name="OpenStreetMap"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /></LayersControl.BaseLayer><LayersControl.BaseLayer name="Topographic"><TileLayer attribution="Map data" url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png" /></LayersControl.BaseLayer></LayersControl><Recenter center={center}/>
      {showIncidents && filteredIncidents.map(i=><CircleMarker key={`i${i.id}`} center={[i.lat,i.lng]} radius={9} pathOptions={{color:'#b45309',fillColor:'#f59e0b',fillOpacity:.85}}><Popup><b>{i.title}</b><br/>{i.category} · {i.region}<br/>Severity: {i.severity}<br/><small>Sample record — verify location.</small></Popup></CircleMarker>)}
      {showResources && filteredResources.map(r=><CircleMarker key={`r${r.id}`} center={[r.lat,r.lng]} radius={7} pathOptions={{color:'#166534',fillColor:'#22a06b',fillOpacity:.85}}><Popup><b>{r.name}</b><br/>{r.type}<br/>{r.region} · {r.district}<br/><small>Sample record — verify location.</small></Popup></CircleMarker>)}
    </MapContainer><div className="map-legend"><b><Layers size={14}/> Map layers</b><label><input type="checkbox" checked={showIncidents} onChange={e=>setShowIncidents(e.target.checked)}/> <i className="legend-dot amber"/> Environmental incidents</label><label><input type="checkbox" checked={showResources} onChange={e=>setShowResources(e.target.checked)}/> <i className="legend-dot green"/> Natural resources</label><div className="legend-note"><LocateFixed size={13}/> Select a marker for details</div></div></div>
  </div>;
}
