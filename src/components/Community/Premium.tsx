import React from "react";
import { Flex, Icon, Text, Stack, Button } from "@chakra-ui/react";
import { GiCheckedShield } from "react-icons/gi";
import { project } from "../../project";

const Premium: React.FC = () => {
  return (
    <Flex
      direction="column"
      bg="white"
      borderRadius={4}
      p="12px"
      border="1px solid"
      borderColor="gray.300"
    >
      <Flex mb={2}>
        <Icon as={GiCheckedShield} fontSize={26} color="brand.100" mt={2} />
        <Stack spacing={1} fontSize="9pt" pl={2}>
          <Text fontWeight={600}>About this demo</Text>
          <Text>A DevSecOps community app maintained by {project.owner}.</Text>
        </Stack>
      </Flex>
      <Button as="a" href={project.repository} target="_blank" rel="noopener noreferrer" height="30px" bg="brand.100">
        View the project
      </Button>
    </Flex>
  );
};
export default Premium;
