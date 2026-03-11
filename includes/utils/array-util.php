<?php

namespace StoreEngine\Utils;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class ArrayUtil {
	public static function insert_assoc_on_pos(array $array, array $daa, $key, bool $after = false ): array {
		$index      = array_search( $key, $array );
		$index      = $after ? $index + 1 : $index;
		$arrayEnd   = array_splice( $array, $index );
		$arrayStart = array_splice( $array, 0, $index );

		return array_merge( $arrayStart, $daa, $arrayEnd );
	}

	/**
	 * Flatten multidimensional array.
	 *
	 * @param array $array
	 * @param bool $keys
	 *
	 * @return array
	 */
	public static function flatten( array $array, bool $keys = false ): array {
		$return = [];

		if ( $keys ) {
			array_walk_recursive( $array, function ( $a, $b ) use ( &$return ) {
				$return[ $b ] = $a;
			} );

			return $return;
		}

		array_walk_recursive( $array, function ( $a ) use ( &$return ) {
			$return[] = $a;
		} );

		return $return;
	}
}

// End of file array-util.php.
