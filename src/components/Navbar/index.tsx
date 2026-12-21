import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { User } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { defaultMenuItem } from "../../atoms/directoryMenuAtom";
import { auth } from "../../firebase/clientApp";
import Directory from "./Directory";
import RightContent from "./RightContent";
import SearchInput from "./SearchInput";
import useDirectory from "../../hooks/useDirectory";
import { project } from "../../project";

const Navbar: React.FC = () => {
  const [user] = useAuthState(auth);

  // Use <Link> for initial build; implement directory logic near end
  const { onSelectMenuItem } = useDirectory();

  return (
    <Flex
      bg="white"
      height="44px"
      padding="6px 12px"
      justifyContent={{ md: "space-between" }}
    >
      <Flex
        as="button"
        type="button"
        aria-label={`${project.title} home`}
        align="center"
        flexShrink={0}
        mr={{ base: 1, md: 3 }}
        onClick={() => onSelectMenuItem(defaultMenuItem)}
      >
        <Box bg="blue.700" color="white" borderRadius="md" px={2} py={1} fontSize="sm" fontWeight="bold" aria-hidden="true">
          BJ
        </Box>
        <Text display={{ base: "none", lg: "block" }} ml={2} fontWeight="bold">
          {project.title}
        </Text>
      </Flex>
      {user && <Directory />}
      <SearchInput user={user as User} />
      <RightContent user={user as User} />
    </Flex>
  );
};
export default Navbar;
