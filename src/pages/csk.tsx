import type { GetServerSideProps } from "next";

export default function CskRedirectPage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: "/pbl/csk",
    permanent: false,
  },
});
