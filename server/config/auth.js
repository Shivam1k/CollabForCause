const MIN_SECRET_LENGTH = 32;

/**
 * Returns the JWT signing secret.
 *
 * A missing or weak secret must never be replaced with a known fallback,
 * otherwise anyone who knows that fallback could forge authentication tokens.
 */
export const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();

  if (!secret || secret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `JWT_SECRET must be configured with at least ${MIN_SECRET_LENGTH} characters.`
    );
  }

  return secret;
};
