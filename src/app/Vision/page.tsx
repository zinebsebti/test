import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { Mailchimp } from "@/components";
import { Posts } from "@/components/Vision/Vision/Posts";
import { baseURL, Vision, person, newsletter } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: Vision.title,
    description: Vision.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(Vision.title)}`,
    path: Vision.path,
  });
}

export default function VisionPage() {
  return (
    <Column maxWidth="s">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={Vision.title}
        description={Vision.description}
        path={Vision.path}
        image={`/api/og/generate?title=${encodeURIComponent(Vision.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/Vision`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="display-strong-s">
        {Vision.title}
      </Heading>
      <Column
        fillWidth flex={1}>
        <Posts range={[1,1]} thumbnail direction="column"/>
        <Posts range={[2,3]} thumbnail/>
        <Posts range={[4]} columns="2"/>
      </Column>
      {newsletter.display && <Mailchimp newsletter={newsletter} />}
    </Column>
  );
}
