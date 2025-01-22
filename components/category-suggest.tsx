import Link from "next/link";
import Label from "./label";
import {useEffect, useState} from "react";

export default function CategoryLabelSuggest({categories, nomargin = false}) {
  return (
    <div className="flex gap-3">
      {categories?.length &&
          categories.slice(0).map((category, index) => (
          <Link
            href={`/category/`}
            key={index}>
            <Label nomargin={nomargin} color={category.color}>
              {category.name}
            </Label>
          </Link>
        ))}
    </div>
  );
}
