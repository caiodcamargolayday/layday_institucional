import crypto from 'crypto';

const API_VERSION = 'v21.0';

export function getCapiConfigs(origin: string): Array<{ pixelId: string; accessToken: string }> {
  if (origin === 'anniversary' || origin === 'anniversary-canggu' || origin === '11-years-layday') {
    const configs: Array<{ pixelId: string; accessToken: string }> = [];

    // Canggu Dataset
    const cangguPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY || '1392233983092323';
    const cangguToken = process.env.META_ACCESS_TOKEN_ANNIVERSARY_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY || 'EAAYA08KKYP4BSXV9LXzO9ovjTLM6m6STy9vZBWScpoMUcJbQ22qcs63bt6rC2rhv7NsnndXwhuCTGnAZBFAEQjAEkEMjQdsqTnl0op9tR62HOgEvgcjYTWGQYu5C0zX5jZBD1EmiZAliNh3RdpS65homAlMmYL2sH1sIFM9ORya1bZCevUaHdndDhgyZAT2QZDZD';
    if (cangguPixel && cangguToken) {
      configs.push({ pixelId: cangguPixel, accessToken: cangguToken });
    }

    // Gili T Dataset
    const gilitPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_GILIT || '1036889488979198';
    const gilitToken = process.env.META_ACCESS_TOKEN_ANNIVERSARY_GILIT || 'EAARrizXTDwMBSSRiv6tURLZCs3XdYQVhMJuKo9UgkE9d1qXOUbqyAkHSVwqKnyw53T13TsGTcZBeSl0bUHmb7RRpEuk5V6ZAVOJ4BhjTwxN9GZAmXxO8aPpQcmSrkiJDVLQK1EIKL8PGS8PcUp7AOZCUoLXvXBQJorZC33Izj41jSBPt7oxJOUiwKZBm99SlQZDZD';
    if (gilitPixel && gilitToken) {
      configs.push({ pixelId: gilitPixel, accessToken: gilitToken });
    }

    return configs;
  }

  if (origin === 'beerpong' || origin === 'beerpong-gilit' || origin === 'gilit-beerpong') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_BEERPONG_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_BEERPONG_GILIT || 'EAARrizXTDwMBSr50dLo4MR79nQgmddNTlmL07YAaxMlp4Se2txcLVBtJZCm95qn0KlGpwdMZAZCZCWSIYcQQEYLjfuKMLzCpKichM6OMdAWsxShSgEENQkCjBrRkPTUmXv0DhU4ZAnM5cXtvo26mqnGGm2dhNBd3wFipKdLGGScpbyKWqa4YZAYNgTfSUZCZBPpPpAZDZD',
    }];
  }

  if (origin === 'anniversary-gilit') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_ANNIVERSARY_GILIT || 'EAARrizXTDwMBSSRiv6tURLZCs3XdYQVhMJuKo9UgkE9d1qXOUbqyAkHSVwqKnyw53T13TsGTcZBeSl0bUHmb7RRpEuk5V6ZAVOJ4BhjTwxN9GZAmXxO8aPpQcmSrkiJDVLQK1EIKL8PGS8PcUp7AOZCUoLXvXBQJorZC33Izj41jSBPt7oxJOUiwKZBm99SlQZDZD',
    }];
  }

  if (origin === 'anniversary-uluwatu' || origin === '2-years-layday-uluwatu') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_ULUWATU || '1035484145914151',
      accessToken: process.env.META_ACCESS_TOKEN_ANNIVERSARY_ULUWATU || 'EAANDHKnVCjkBSYuAMjZB7EuU74wc0r5YrDZAlmrtkgxZByC8MDfivPsKzG4NcW7Du42Lmu38z6MPvi84mxWX2X3mcPGkMVqru5smb8hDwp3sKVIQbZAj1WzT7sG2MAhV5rsCBSxicf48IA9oll2Ct0TSqz3HK46oZB1xZBcEnmLNQ2pDHN1vRQsLHSznN6SAZDZD',
    }];
  }

  if (origin === 'oktoberfest-gilit' || origin === 'oktober-fast-gilit') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_OKTOBERFEST_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_OKTOBERFEST_GILIT || 'EAARrizXTDwMBSod5ZBMBYZBiUvEIvD87TCZCX7YCROR1K7xdgHRjJvvuaUgielB55UEPFk5jUEaNqWQGMpQYKp5EwJSKLSdBe8WP3zZBdIZA1EcwYGp3C4RTfVavhWKBfNJOTC5GZAjuSFynNcFsIzjnzxqjZARsbVjP26d8SqGNFGgMcZBSNfKHC9CNS9AFtAZDZD',
    }];
  }

  if (origin === 'oktoberfest' || origin === 'oktoberfest-canggu' || origin === 'oktober-fast-canggu') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_OKTOBERFEST_CANGGU || '1392233983092323',
      accessToken: process.env.META_ACCESS_TOKEN_OKTOBERFEST_CANGGU || 'EAAYA08KKYP4BSrENwf3otuqA2OinCuyNt5uje1cJ53vqtchLkAo7uDvfydsFTliRCAMu1hcZCYg57Ueu1xUMZAvKQ4jZCpuPC83Vej35tInQRTRhIFYkZCzhWEBE6hdRdDLqICdYWnIoxgiyeuFkd9mrk1OqV9OjyPsQ6dwL8VyUFhiLtz8DiHefgbYZAYQZDZD',
    }];
  }

  if (origin === 'canggu' || origin === 'halloween-canggu-lp' || origin === 'halloween-direct-booking-canggu' || origin === 'black-friday-canggu' || origin === 'black-friday-r-and-r' || origin === 'black-friday-re-r' || origin === 'r-and-r' || origin === 'r_and_r' || origin === 're-r' || origin === 'christmas-canggu') {
    const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID_LDCANGGU || '976155272048859';
    const accessToken = process.env.META_ACCESS_TOKEN_LDCANGGU || 'EAAYA08KKYP4BRh8JT9GjVyPW6AzZAaBs30otgl6b3x77Ko0c6xHGtJCC0syLfdJYsM9MymdrWw3j6X7b4EW2tfh5yQ68ZBW0QxbvcYUoxZA8z57';
    return [{ pixelId, accessToken }];
  }

  if (origin === 'gilit' || origin === 'black-friday-gilit' || origin === 'christmas-gilit') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDGILIT || '1264553262088469',
      accessToken: process.env.META_ACCESS_TOKEN_LDGILIT || 'EAARrizXTDwMBRuT7E0ikd5Qe0ZBdNUFV3chhnBJDBkgti4G3BIUmuaLTKLp5yZA4AWqh482CNsXlXcTU04eSrTXnhgAClqHjXoCyklubr5nI1J7D',
    }];
  }

  if (origin === 'uluwatu' || origin === 'black-friday-uluwatu' || origin === 'christmas-uluwatu') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDULUWATU || '1188168500073960',
      accessToken: process.env.META_ACCESS_TOKEN_LDULUWATU || 'EAANDHKnVCjkBRtY6ljG2IaZAqKuQjcADth7rJDWGlqdRzZAiz6JVY1wMDoSr7oAl3NO1zWWZAl5XSqJhZAZC82yGZCB8XOakHVwUtzMmwiAZBf',
    }];
  }

  if (origin === 'black-friday') {
    return [
      {
        pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDCANGGU || '976155272048859',
        accessToken: process.env.META_ACCESS_TOKEN_LDCANGGU || 'EAAYA08KKYP4BRh8JT9GjVyPW6AzZAaBs30otgl6b3x77Ko0c6xHGtJCC0syLfdJYsM9MymdrWw3j6X7b4EW2tfh5yQ68ZBW0QxbvcYUoxZA8z57',
      },
      {
        pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDGILIT || '1264553262088469',
        accessToken: process.env.META_ACCESS_TOKEN_LDGILIT || 'EAARrizXTDwMBRuT7E0ikd5Qe0ZBdNUFV3chhnBJDBkgti4G3BIUmuaLTKLp5yZA4AWqh482CNsXlXcTU04eSrTXnhgAClqHjXoCyklubr5nI1J7D',
      },
      {
        pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDULUWATU || '1188168500073960',
        accessToken: process.env.META_ACCESS_TOKEN_LDULUWATU || 'EAANDHKnVCjkBRtY6ljG2IaZAqKuQjcADth7rJDWGlqdRzZAiz6JVY1wMDoSr7oAl3NO1zWWZAl5XSqJhZAZC82yGZCB8XOakHVwUtzMmwiAZBf',
      },
    ];
  }

  if (origin === 'halloween' || origin === 'halloween-canggu' || origin === 'halloween-ld-canggu' || origin === 'layday-of-the-dead') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY || '1392233983092323',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY || 'EAAYA08KKYP4BSXV9LXzO9ovjTLM6m6STy9vZBWScpoMUcJbQ22qcs63bt6rC2rhv7NsnndXwhuCTGnAZBFAEQjAEkEMjQdsqTnl0op9tR62HOgEvgcjYTWGQYu5C0zX5jZBD1EmiZAliNh3RdpS65homAlMmYL2sH1sIFM9ORya1bZCevUaHdndDhgyZAT2QZDZD',
    }];
  }

  if (origin === 'halloween-gilit' || origin === 'halloween-ld-gilit') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_GILIT || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_GILIT || process.env.META_ACCESS_TOKEN_ANNIVERSARY_GILIT || 'EAARrizXTDwMBSSRiv6tURLZCs3XdYQVhMJuKo9UgkE9d1qXOUbqyAkHSVwqKnyw53T13TsGTcZBeSl0bUHmb7RRpEuk5V6ZAVOJ4BhjTwxN9GZAmXxO8aPpQcmSrkiJDVLQK1EIKL8PGS8PcUp7AOZCUoLXvXBQJorZC33Izj41jSBPt7oxJOUiwKZBm99SlQZDZD',
    }];
  }

  if (origin === 'halloween-uluwatu' || origin === 'halloween-ld-uluwatu') {
    return [{
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_ULUWATU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_ULUWATU || '1035484145914151',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_ULUWATU || process.env.META_ACCESS_TOKEN_ANNIVERSARY_ULUWATU || 'EAANDHKnVCjkBSYuAMjZB7EuU74wc0r5YrDZAlmrtkgxZByC8MDfivPsKzG4NcW7Du42Lmu38z6MPvi84mxWX2X3mcPGkMVqru5smb8hDwp3sKVIQbZAj1WzT7sG2MAhV5rsCBSxicf48IA9oll2Ct0TSqz3HK46oZB1xZBcEnmLNQ2pDHN1vRQsLHSznN6SAZDZD',
    }];
  }

  const single = getCapiConfig(origin);
  if (single.pixelId && single.accessToken) {
    return [{ pixelId: single.pixelId, accessToken: single.accessToken }];
  }
  return [];
}

export function getCapiConfig(origin: string) {
  if (origin === 'canggu' || origin === 'halloween-canggu-lp' || origin === 'halloween-direct-booking-canggu' || origin === 'black-friday-canggu' || origin === 'black-friday-r-and-r' || origin === 'black-friday-re-r' || origin === 'r-and-r' || origin === 'r_and_r' || origin === 're-r' || origin === 'christmas-canggu') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDCANGGU || '976155272048859',
      accessToken: process.env.META_ACCESS_TOKEN_LDCANGGU || 'EAAYA08KKYP4BRh8JT9GjVyPW6AzZAaBs30otgl6b3x77Ko0c6xHGtJCC0syLfdJYsM9MymdrWw3j6X7b4EW2tfh5yQ68ZBW0QxbvcYUoxZA8z57',
    };
  }

  if (origin === 'halloween' || origin === 'halloween-canggu' || origin === 'halloween-ld-canggu' || origin === 'layday-of-the-dead') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY || '1392233983092323',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY || 'EAAYA08KKYP4BSXV9LXzO9ovjTLM6m6STy9vZBWScpoMUcJbQ22qcs63bt6rC2rhv7NsnndXwhuCTGnAZBFAEQjAEkEMjQdsqTnl0op9tR62HOgEvgcjYTWGQYu5C0zX5jZBD1EmiZAliNh3RdpS65homAlMmYL2sH1sIFM9ORya1bZCevUaHdndDhgyZAT2QZDZD',
    };
  }
  if (origin === 'halloween-gilit' || origin === 'halloween-ld-gilit') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_GILIT || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_GILIT || process.env.META_ACCESS_TOKEN_ANNIVERSARY_GILIT || 'EAARrizXTDwMBSSRiv6tURLZCs3XdYQVhMJuKo9UgkE9d1qXOUbqyAkHSVwqKnyw53T13TsGTcZBeSl0bUHmb7RRpEuk5V6ZAVOJ4BhjTwxN9GZAmXxO8aPpQcmSrkiJDVLQK1EIKL8PGS8PcUp7AOZCUoLXvXBQJorZC33Izj41jSBPt7oxJOUiwKZBm99SlQZDZD',
    };
  }
  if (origin === 'halloween-uluwatu' || origin === 'halloween-ld-uluwatu') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_HALLOWEEN_ULUWATU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_ULUWATU || '1035484145914151',
      accessToken: process.env.META_ACCESS_TOKEN_HALLOWEEN_ULUWATU || process.env.META_ACCESS_TOKEN_ANNIVERSARY_ULUWATU || 'EAANDHKnVCjkBSYuAMjZB7EuU74wc0r5YrDZAlmrtkgxZByC8MDfivPsKzG4NcW7Du42Lmu38z6MPvi84mxWX2X3mcPGkMVqru5smb8hDwp3sKVIQbZAj1WzT7sG2MAhV5rsCBSxicf48IA9oll2Ct0TSqz3HK46oZB1xZBcEnmLNQ2pDHN1vRQsLHSznN6SAZDZD',
    };
  }
  if (origin === 'oktoberfest-gilit' || origin === 'oktober-fast-gilit') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_OKTOBERFEST_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_OKTOBERFEST_GILIT || 'EAARrizXTDwMBSod5ZBMBYZBiUvEIvD87TCZCX7YCROR1K7xdgHRjJvvuaUgielB55UEPFk5jUEaNqWQGMpQYKp5EwJSKLSdBe8WP3zZBdIZA1EcwYGp3C4RTfVavhWKBfNJOTC5GZAjuSFynNcFsIzjnzxqjZARsbVjP26d8SqGNFGgMcZBSNfKHC9CNS9AFtAZDZD',
    };
  }
  if (origin === 'oktoberfest' || origin === 'oktoberfest-canggu' || origin === 'oktober-fast-canggu') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_OKTOBERFEST_CANGGU || '1392233983092323',
      accessToken: process.env.META_ACCESS_TOKEN_OKTOBERFEST_CANGGU || 'EAAYA08KKYP4BSrENwf3otuqA2OinCuyNt5uje1cJ53vqtchLkAo7uDvfydsFTliRCAMu1hcZCYg57Ueu1xUMZAvKQ4jZCpuPC83Vej35tInQRTRhIFYkZCzhWEBE6hdRdDLqICdYWnIoxgiyeuFkd9mrk1OqV9OjyPsQ6dwL8VyUFhiLtz8DiHefgbYZAYQZDZD',
    };
  }
  if (origin === 'anniversary' || origin === 'anniversary-canggu' || origin === '11-years-layday') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_CANGGU || process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY || '1392233983092323',
      accessToken: process.env.META_ACCESS_TOKEN_ANNIVERSARY_CANGGU || process.env.META_ACCESS_TOKEN_ANNIVERSARY || 'EAAYA08KKYP4BSXV9LXzO9ovjTLM6m6STy9vZBWScpoMUcJbQ22qcs63bt6rC2rhv7NsnndXwhuCTGnAZBFAEQjAEkEMjQdsqTnl0op9tR62HOgEvgcjYTWGQYu5C0zX5jZBD1EmiZAliNh3RdpS65homAlMmYL2sH1sIFM9ORya1bZCevUaHdndDhgyZAT2QZDZD',
    };
  }
  if (origin === 'beerpong' || origin === 'beerpong-gilit' || origin === 'gilit-beerpong') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_BEERPONG_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_BEERPONG_GILIT || 'EAARrizXTDwMBSr50dLo4MR79nQgmddNTlmL07YAaxMlp4Se2txcLVBtJZCm95qn0KlGpwdMZAZCZCWSIYcQQEYLjfuKMLzCpKichM6OMdAWsxShSgEENQkCjBrRkPTUmXv0DhU4ZAnM5cXtvo26mqnGGm2dhNBd3wFipKdLGGScpbyKWqa4YZAYNgTfSUZCZBPpPpAZDZD',
    };
  }
  if (origin === 'anniversary-gilit') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_GILIT || '1036889488979198',
      accessToken: process.env.META_ACCESS_TOKEN_ANNIVERSARY_GILIT || 'EAARrizXTDwMBSSRiv6tURLZCs3XdYQVhMJuKo9UgkE9d1qXOUbqyAkHSVwqKnyw53T13TsGTcZBeSl0bUHmb7RRpEuk5V6ZAVOJ4BhjTwxN9GZAmXxO8aPpQcmSrkiJDVLQK1EIKL8PGS8PcUp7AOZCUoLXvXBQJorZC33Izj41jSBPt7oxJOUiwKZBm99SlQZDZD',
    };
  }
  if (origin === 'anniversary-uluwatu' || origin === '2-years-layday-uluwatu') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_ANNIVERSARY_ULUWATU || '1035484145914151',
      accessToken: process.env.META_ACCESS_TOKEN_ANNIVERSARY_ULUWATU || 'EAANDHKnVCjkBSYuAMjZB7EuU74wc0r5YrDZAlmrtkgxZByC8MDfivPsKzG4NcW7Du42Lmu38z6MPvi84mxWX2X3mcPGkMVqru5smb8hDwp3sKVIQbZAj1WzT7sG2MAhV5rsCBSxicf48IA9oll2Ct0TSqz3HK46oZB1xZBcEnmLNQ2pDHN1vRQsLHSznN6SAZDZD',
    };
  }
  if (origin === 'gilit' || origin === 'black-friday-gilit' || origin === 'christmas-gilit') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDGILIT || '1264553262088469',
      accessToken: process.env.META_ACCESS_TOKEN_LDGILIT || 'EAARrizXTDwMBRuT7E0ikd5Qe0ZBdNUFV3chhnBJDBkgti4G3BIUmuaLTKLp5yZA4AWqh482CNsXlXcTU04eSrTXnhgAClqHjXoCyklubr5nI1J7D',
    };
  }
  if (origin === 'coday') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_CODAY,
      accessToken: process.env.META_ACCESS_TOKEN_CODAY,
    };
  }
  if (origin === 'uluwatu' || origin === 'black-friday-uluwatu' || origin === 'christmas-uluwatu') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDULUWATU || '1188168500073960',
      accessToken: process.env.META_ACCESS_TOKEN_LDULUWATU || 'EAANDHKnVCjkBRtY6ljG2IaZAqKuQjcADth7rJDWGlqdRzZAiz6JVY1wMDoSr7oAl3NO1zWWZAl5XSqJhZAZC82yGZCB8XOakHVwUtzMmwiAZBf',
    };
  }
  if (origin === 'vice') {
    return {
      pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_VICE,
      accessToken: process.env.META_ACCESS_TOKEN_VICE,
    };
  }
  return {
    pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID_LDCANGGU || '976155272048859',
    accessToken: process.env.META_ACCESS_TOKEN_LDCANGGU || 'EAAYA08KKYP4BRh8JT9GjVyPW6AzZAaBs30otgl6b3x77Ko0c6xHGtJCC0syLfdJYsM9MymdrWw3j6X7b4EW2tfh5yQ68ZBW0QxbvcYUoxZA8z57',
  };
}

/**
 * Hash a string value with SHA256 (required by Meta for PII fields)
 * Do NOT hash: fbp, fbc, ip, user_agent
 */
export function hash(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  return crypto
    .createHash('sha256')
    .update(String(value).trim().toLowerCase())
    .digest('hex');
}

/**
 * Normalize phone to E.164 format before hashing
 * e.g. +62812345678 or 62812345678 or 08123456789
 */
export function normalizePhone(phone: string | undefined | null): string | undefined {
  if (!phone) return undefined;
  let p = String(phone).replace(/\D/g, '');
  if (p.startsWith('0')) p = '62' + p.slice(1); // Indonesian local format
  if (!p.startsWith('62')) p = '62' + p;
  return '+' + p;
}

export interface RegistrationEventParams {
  eventId: string;
  eventSourceUrl?: string;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  country?: string;
  eventName?: string;
  contentName?: string;
  actionSource?: 'chat' | 'website' | 'system' | 'other';
}

export function buildRegistrationEvent({
  eventId,
  eventSourceUrl = 'https://laydayhostels.com/beerpongatldgilit',
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
  email,
  phone,
  firstName,
  lastName,
  country = 'id',
  eventName = 'CompleteRegistration',
  contentName = 'Beerpong Championship Registration (WhatsApp)',
  actionSource = 'chat',
}: RegistrationEventParams) {
  return {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: actionSource,

    user_data: {
      em: email ? [hash(email)] : undefined,
      ph: phone ? [hash(normalizePhone(phone))] : undefined,
      fn: firstName ? [hash(firstName)] : undefined,
      ln: lastName ? [hash(lastName)] : undefined,
      country: country ? [hash(country)] : undefined,

      client_ip_address: clientIp || undefined,
      client_user_agent: clientUserAgent || undefined,
      fbp: fbp || undefined,
      fbc: fbc || undefined,
    },

    custom_data: {
      content_name: contentName,
      status: 'confirmed_on_whatsapp',
    },
  };
}

export interface PurchaseEventParams {
  eventId: string;
  eventSourceUrl: string;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  country?: string;
  value: string | number;
  orderId: string;
}

export interface ContactEventParams {
  eventId: string;
  eventSourceUrl: string;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  country?: string;
}

export interface InitiateCheckoutEventParams {
  eventId: string;
  eventSourceUrl: string;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  country?: string;
  contentName?: string;
  currency?: string;
  value?: number;
}

/**
 * Build an InitiateCheckout event payload (for Meta Ads Direct Booking tracking)
 */
export function buildInitiateCheckoutEvent({
  eventId,
  eventSourceUrl,
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
  email,
  phone,
  firstName,
  lastName,
  country = 'id',
  contentName = 'Black Friday Direct Booking',
  currency = 'IDR',
  value = 0,
}: InitiateCheckoutEventParams) {
  return {
    event_name: 'InitiateCheckout',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: 'website',

    user_data: {
      em: email ? [hash(email)] : undefined,
      ph: phone ? [hash(normalizePhone(phone))] : undefined,
      fn: firstName ? [hash(firstName)] : undefined,
      ln: lastName ? [hash(lastName)] : undefined,
      country: country ? [hash(country)] : undefined,

      client_ip_address: clientIp || undefined,
      client_user_agent: clientUserAgent || undefined,
      fbp: fbp || undefined,
      fbc: fbc || undefined,
    },

    custom_data: {
      content_name: contentName,
      currency: currency,
      value: value,
      content_type: 'hotel',
    },
  };
}

export interface LeadEventParams {
  eventId: string;
  eventSourceUrl: string;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  country?: string;
  contentName?: string;
}

/**
 * Build a Lead event payload (for Meta Ads Lead conversion tracking)
 */
export function buildLeadEvent({
  eventId,
  eventSourceUrl,
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
  email,
  phone,
  firstName,
  lastName,
  country = 'id',
  contentName = '11 Years Lay Day Anniversary Guestlist',
}: LeadEventParams) {
  return {
    event_name: 'Lead',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: 'website',

    user_data: {
      em: email ? [hash(email)] : undefined,
      ph: phone ? [hash(normalizePhone(phone))] : undefined,
      fn: firstName ? [hash(firstName)] : undefined,
      ln: lastName ? [hash(lastName)] : undefined,
      country: country ? [hash(country)] : undefined,

      client_ip_address: clientIp || undefined,
      client_user_agent: clientUserAgent || undefined,
      fbp: fbp || undefined,
      fbc: fbc || undefined,
    },

    custom_data: {
      content_name: contentName,
      currency: 'IDR',
    },
  };
}

/**
 * Build a Purchase event payload
 */
export function buildPurchaseEvent({
  eventId,
  eventSourceUrl,
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
  email,
  phone,
  firstName,
  lastName,
  country = 'id', // Indonesia default
  value,
  orderId,
}: PurchaseEventParams) {
  return {
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: 'website',

    user_data: {
      // PII — must be SHA256 hashed
      em: email ? [hash(email)] : undefined,
      ph: phone ? [hash(normalizePhone(phone))] : undefined,
      fn: firstName ? [hash(firstName)] : undefined,
      ln: lastName ? [hash(lastName)] : undefined,
      country: country ? [hash(country)] : undefined,

      // Do NOT hash these
      client_ip_address: clientIp || undefined,
      client_user_agent: clientUserAgent || undefined,
      fbp: fbp || undefined,
      fbc: fbc || undefined,
    },

    custom_data: {
      value: parseFloat(String(value)),
      currency: 'IDR',
      order_id: orderId,
      content_type: 'hotel',
    },
  };
}

/**
 * Build a Contact event payload
 */
export function buildContactEvent({
  eventId,
  eventSourceUrl,
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
  email,
  phone,
  firstName,
  lastName,
  country = 'id',
}: ContactEventParams) {
  return {
    event_name: 'Contact',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: 'website',

    user_data: {
      em: email ? [hash(email)] : undefined,
      ph: phone ? [hash(normalizePhone(phone))] : undefined,
      fn: firstName ? [hash(firstName)] : undefined,
      ln: lastName ? [hash(lastName)] : undefined,
      country: country ? [hash(country)] : undefined,

      client_ip_address: clientIp || undefined,
      client_user_agent: clientUserAgent || undefined,
      fbp: fbp || undefined,
      fbc: fbc || undefined,
    },
  };
}

/**
 * Send one or more events to Meta Conversions API
 * @param {Array} events - array of event objects
 * @param {string} origin - venue / campaign origin identifier
 * @param {string} testEventCode - optional, from Events Manager > Test Events
 */
export async function sendToMetaCAPI(events: any[], origin: string, testEventCode: string | null = null) {
  const configs = getCapiConfigs(origin);
  if (configs.length === 0) {
    console.log(`[Meta CAPI] Missing configuration for origin: ${origin}`);
    return;
  }

  const results = await Promise.allSettled(
    configs.map(async (config) => {
      const body: any = { data: events };
      if (testEventCode) body.test_event_code = testEventCode;

      const endpoint = `https://graph.facebook.com/${API_VERSION}/${config.pixelId}/events`;
      const response = await fetch(`${endpoint}?access_token=${config.accessToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      if (!response.ok) {
        console.error(`[Meta CAPI] Error for pixel ${config.pixelId}:`, JSON.stringify(result));
        throw new Error(`Meta CAPI request failed for pixel ${config.pixelId}`);
      }

      console.log(`[Meta CAPI] Success for pixel ${config.pixelId}:`, JSON.stringify(result));
      return result;
    })
  );

  return results;
}
