import { groq } from "next-sanity";
import { sanityClient } from "./sanity.client";

export async function getSiteSettings() {
  return sanityClient.fetch(
    groq`*[_type == "siteSettings"][0]`
  );
}

export async function getSeoSettings() {
  return sanityClient.fetch(
    groq`*[_type == "seoSettings"][0]`
  );
}

export async function getHomePage() {
  return sanityClient.fetch(
    groq`*[_type == "homePage"][0]`
  );
}

export async function getServicePageBySlug(slug: string) {
  return sanityClient.fetch(
    groq`*[_type == "servicePage" && slug == $slug][0]`,
    { slug }
  );
}

export async function getContactPage() {
  return sanityClient.fetch(
    groq`*[_type == "contactPage"][0]`
  );
}

export async function getContactSettings() {
  return sanityClient.fetch(
    groq`*[_type == "contactSettings"][0]`
  );
}
