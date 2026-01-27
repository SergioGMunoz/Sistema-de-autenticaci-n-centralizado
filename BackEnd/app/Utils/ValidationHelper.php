<?php

namespace App\Utils;

class ValidationHelper
{
    public static function validateRange($value, int $min, int $max, int $default): int
    {
        $intValue = (int)$value;

        if ($intValue < $min || $intValue > $max) {
            return $default;
        }

        return $intValue;
    }

    public static function isValidDate(?string $date): bool
    {
        if ($date === null) {
            return false;
        }

        // Solo valido  YYYY-MM-DD o YYYY-MM-DD HH:MM:SS
        $regex = '/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])(\s([01]\d|2[0-3]):[0-5]\d:[0-5]\d)?$/';

        return preg_match($regex, $date) === 1;
    }
}
