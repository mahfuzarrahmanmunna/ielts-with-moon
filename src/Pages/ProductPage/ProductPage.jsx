import { GetServerSideProps } from "next";
import { TitleSection } from "../TitleSection/TitleSection"

interface ProductProps {
    title: string;
}

const ProductPage: React.FC<ProductProps> = ({ title }) => {
    return (
        <>
            <TitleSection />
            {/* other sections like Description, Instructors, etc. */}
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async () => {
    const res = await fetch(
        "https://api.10minuteschool.com/discovery-service/api/v1/products/ielts-course?lang=en",
        {
            headers: {
                "X-TENMS-SOURCE-PLATFORM": "web",
                Accept: "application/json",
            },
        }
    );
    const data = await res.json();

    return {
        props: {
            title: data.title || "IELTS Course",
        },
    };
};

export default ProductPage;
