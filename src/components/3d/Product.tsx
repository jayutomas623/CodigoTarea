import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";

export const Product = ({color, metalness, count}: any) => {
    const texture = useLoader(TextureLoader, '/Imagen.png');

    const FIGURES = [
        { geometry: <boxGeometry args={[1.5, 1.5, 1.5]} />,      position: [-5, 0, 0] },
        { geometry: <cylinderGeometry args={[1, 1, 2, 32]} />,   position: [-3, 0, 0] },
        { geometry: <sphereGeometry args={[1, 64, 64]} />,        position: [ -0.5, 0, 0] },
        { geometry: <torusGeometry args={[1, 0.4, 16, 100]} />,  position: [ 2, 0, 0] },
        { geometry: <coneGeometry args={[1, 2, 32]} />,           position: [ 5, 0, 0] },
    ];

    return (
        <>  
            {FIGURES.slice(0, count).map((fig, i) => (
                <mesh key={i} position={fig.position as any}>
                    {fig.geometry}
                    <meshStandardMaterial
                        color={color}
                        map={texture}
                        metalness={metalness}
                    />
                </mesh>
            ))}
        </>
    );
};