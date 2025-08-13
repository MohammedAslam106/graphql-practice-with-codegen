import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "http://localhost:5050/graphql", // or path to local schema file
    documents: ["src/**/*.ts", "src/**/*.tsx"], // where your gql queries/mutations live
    generates: {
        "./src/__generated__/graphql.ts": {
            plugins: [
                "typescript",
                "typescript-operations",
                "typescript-react-apollo",
            ],
            config: {
                withHooks: true, // generates `useQuery`, `useMutation` hooks
            },
        },
    },
};

export default config;
