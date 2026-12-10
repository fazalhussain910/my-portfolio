import PageHead from "../site/PageHead";
import RoundButton from "../site/RoundButton";
import Footer from "../site/Footer";

export default function NotFound({ ready }) {
  return (
    <>
      <main id="main" tabIndex={-1} className="page">
        <PageHead ready={ready} eyebrow="404" lines={["This page", "doesn't exist."]}>
          <div className="page-head__actions">
            <RoundButton to="/" variant="dark">
              Back to home
            </RoundButton>
          </div>
        </PageHead>
      </main>
      <Footer compact />
    </>
  );
}
