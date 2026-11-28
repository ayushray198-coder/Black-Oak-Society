import MemberCard from "./MemberCard";
import { memberData } from "./memberData";
import ScrollReveal from "../animation/ScrollReveal";

function MemberGrid() {
    return (
        <div
            className="
                mx-auto
                grid
                max-w-[1450px]
                grid-cols-1
                gap-6
                sm:grid-cols-2
                md:grid-cols-3
                lg:grid-cols-5
            "
        >
            {memberData.benefits.map((benefit, index) => (
                <ScrollReveal key={benefit.id} delay={Math.min(index * 0.08, 0.32)} distance={20}>
                    <MemberCard benefit={benefit} />
                </ScrollReveal>
            ))}
        </div>
    );
}

export default MemberGrid;
