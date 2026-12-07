import type { GetServerSideProps } from "next";

export default function PpblRedirectPage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: "/pbl/plutus",
    permanent: false,
  },
});
