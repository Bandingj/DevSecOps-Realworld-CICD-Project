import React from "react";
import { Flex, Link } from "@chakra-ui/react";
import { project } from "../../project";
import Navbar from "../Navbar";

const Layout: React.FC = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <Flex as="footer" justify="center" gap={3} wrap="wrap" borderTopWidth={1} bg="white" px={4} py={3} fontSize="sm">
        <Link href={project.githubProfile} isExternal>{project.owner}</Link>
        <Link href={project.repository} isExternal>Project source on GitHub</Link>
      </Flex>
    </>
  );
};

export default Layout;
