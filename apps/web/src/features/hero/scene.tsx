/** Deeno's team filming on a cliff. Decorative, behind the headline. */
export function Scene() {
    return (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="scene absolute inset-0 overflow-hidden">
                <div className="scene-layer scene-back" />
                <div className="scene-shade" />
                <div className="scene-layer scene-light" />
            </div>

            {/* Outside the frame, so its grass hangs over the next section. */}
            <div className="scene-layer scene-front" />
        </div>
    )
}
