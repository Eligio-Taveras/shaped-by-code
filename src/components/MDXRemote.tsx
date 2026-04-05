import { MDXRemote as MDXRemoteBase } from "next-mdx-remote/rsc";

interface Props {
  source: string;
}

export function MDXRemote({ source }: Props) {
  return <MDXRemoteBase source={source} />;
}
